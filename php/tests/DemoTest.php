<?php declare(strict_types=1);
require_once('DocAsTest.php');

use PHPUnit\Framework\TestCase;


final class DemoTest extends DocAsTest
{
    public function testProjectInfo(): void
    {
        $demo = new Demo;

        $this->write("* Language: `" . $demo->language() . "`");
    }
}
