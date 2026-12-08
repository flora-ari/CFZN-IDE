/*!
 * MindPlus
 * DFR0027 controlled
 */
#include <DFRobot_Libraries.h>
// Create an object
DFRobot_Shake shake;

void shakeEvent2();

// Main program start
void setup() {
	pinMode(2, OUTPUT);
	shake.onShakeEvent(2, shakeEvent2);
}
void loop() {

}

// Event callback function
void shakeEvent2() {
	digitalWrite(2, HIGH);
}
