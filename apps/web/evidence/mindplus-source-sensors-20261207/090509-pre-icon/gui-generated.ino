/*!
 * MindPlus
 * uno
 * 
 */
#include <Arduino.h>
#include <DFString.h>
#include <SimpleList.h>

// Dynamic variables
String mind_s_symbol_801df57b8349a46c4df0;
SimpleList<String> mind_l_symbol_283414ad3a43851da706;
// Function declaration
void DF_s_3b90bb878a233403a7fd(String mind_s_symbol_ced7feba0b6327144272);


// Main program start
void setup() {
	mind_s_symbol_801df57b8349a46c4df0 = "";
	Serial.begin(9600);
mind_s_symbol_801df57b8349a46c4df0 = (dfstring.substring("hello",0,1,0,3));
mind_l_symbol_283414ad3a43851da706.push_back(mind_s_symbol_801df57b8349a46c4df0);
DF_s_3b90bb878a233403a7fd("中文");
Serial.println(analogRead(A1));
Serial.println(analogRead(A2));
Serial.println(analogRead(A3));
Serial.println(analogRead(A1));
Serial.println(analogRead(A2));
Serial.println(analogRead(A3));
}
void loop() {	

}

// Custom function
void DF_s_3b90bb878a233403a7fd(String mind_s_symbol_ced7feba0b6327144272) {
	Serial.println(mind_s_symbol_ced7feba0b6327144272);
}
