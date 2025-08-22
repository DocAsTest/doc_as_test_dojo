<?php declare(strict_types=1);
use PHPUnit\Framework\TestCase;

class DocAsTest extends TestCase
{
    public static $class_name;
    protected $lines;

    protected function setUp(): void
    {        
        $this->lines = [];
        self::$class_name = (new ReflectionClass($this))->getName();
    }

    protected function tearDown(): void
    {
        $name = str_replace('::', '_', $this->toString());
        $received_filename = 'tests/docs/' . $name . '.received.adoc';
        $approved_filename = 'tests/docs/' . $name . '.approved.adoc';

        if (file_exists($received_filename)) 
        {
            unlink($received_filename);
        }

        $text = implode("\n", $this->lines);

        if (!file_exists($approved_filename)) 
        {
            file_put_contents($received_filename, $text);
            $this->assertFileExists($approved_filename, 'No approved file');
        }

        $approved_content = file_get_contents($approved_filename);
        if ($approved_content != $text)
        {
            file_put_contents($received_filename, $text);
            $this->assertEquals($approved_content, $text);
        }
        $this->assertTrue(TRUE);
    }

    public static function setUpBeforeClass(): void
    {
    }

    public static function tearDownAfterClass(): void
    {   
        $class_filename = 'tests/docs/' . self::$class_name . '.approved.adoc';

        $text = "= ".self::$class_name."\n";       
        $text .= ":toc: left\n";
        
        foreach (get_class_methods(self::$class_name) as $test) 
        {
            if (strpos($test, 'test') === 0) {
                $text .= "include::".self::$class_name."_".$test.".approved.adoc[leveloffset=+1]\n";
            }
        }
        file_put_contents($class_filename, $text);
    }

    protected function write(string $text): void
    {
        $this->lines[] = $text;
    }


}