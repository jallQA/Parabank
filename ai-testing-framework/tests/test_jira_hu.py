"""Convención «Parabank: HU-XX · Texto» y resolución HU-XX → clave de Jira (sin red)."""
import sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
import jira_hu as J  # noqa: E402

ID = "HU-9901"  # ID de prueba que no choca con HU reales


class TestConvencion(unittest.TestCase):
    def test_titulo(self):
        self.assertEqual(J.hu_de_titulo("Parabank: HU-04 · Transferencia entre mis cuentas"), "HU-04")
        self.assertEqual(J.hu_de_titulo("parabank:hu-1 · x"), "HU-1")
        self.assertIsNone(J.hu_de_titulo("Otro proyecto: HU-04 · x"))
        self.assertIsNone(J.hu_de_titulo("Login de estudiantes"))
        self.assertIsNone(J.hu_de_titulo(None))

    def test_ids(self):
        self.assertTrue(J.es_id_hu("HU-04"))
        self.assertFalse(J.es_id_hu("APQ-301"))
        self.assertEqual(J.clave_jira("apq-301"), "APQ-301")
        self.assertIsNone(J.clave_jira("ADO-12"))


class TestBacklog(unittest.TestCase):
    def setUp(self):
        self.f = ROOT / "backlog" / f"{ID}.md"
        J.clave_jira.cache_clear()

    def tearDown(self):
        self.f.unlink(missing_ok=True)
        J.clave_jira.cache_clear()

    def test_clave_desde_backlog_sin_red(self):
        self.f.write_text(f"# APQ-77 · Parabank: {ID} · x\n\n**Fuente:** Jira · https://sitio.example/browse/APQ-77\n", encoding="utf-8")
        self.assertEqual(J.clave_en_backlog(ID), "APQ-77")
        self.assertEqual(J.clave_jira(ID, red=False), "APQ-77")

    def test_hu_local_sin_clave(self):
        self.f.write_text(f"# {ID} · local\n", encoding="utf-8")
        self.assertIsNone(J.clave_jira(ID, red=False))


if __name__ == "__main__":
    unittest.main()
