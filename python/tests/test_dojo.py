from doc_as_test_pytest import DocAsTest, doc, doc_module
from dojo.demo import language

class TestDemo:
    """
    Demo for DocAsTest.
    """
    
    def test_project_info(self, doc): 
        doc.write(f"* Language: `" + language() + "`")
        