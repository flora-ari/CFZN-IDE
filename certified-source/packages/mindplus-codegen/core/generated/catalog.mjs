// Generated context requirements; static dependencies are included transitively.
const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
export const methodCatalog = freeze({
  "control": {
    "className": "Control",
    "instance": {
      "control_wait": {
        "methods": [
          "addCode"
        ],
        "properties": []
      },
      "control_repeat": {
        "methods": [
          "addCode",
          "formatCodeInBraces",
          "getBoardSeries"
        ],
        "properties": [
          "board"
        ]
      },
      "control_if": {
        "methods": [
          "addCode",
          "formatCodeInBraces"
        ],
        "properties": []
      },
      "control_if_else": {
        "methods": [
          "addCode",
          "formatCodeInBraces"
        ],
        "properties": []
      },
      "control_if_else_special": {
        "methods": [
          "addCode",
          "formatCodeInBraces"
        ],
        "properties": []
      },
      "control_wait_until": {
        "methods": [
          "addCode",
          "getBoardSeries"
        ],
        "properties": [
          "board"
        ]
      },
      "control_repeat_until": {
        "methods": [
          "addCode",
          "formatCodeInBraces",
          "getBoardSeries"
        ],
        "properties": [
          "board"
        ]
      },
      "control_loop": {
        "methods": [
          "addCode",
          "formatCodeInBraces",
          "getBoardSeries"
        ],
        "properties": [
          "board"
        ]
      }
    },
    "static": {
      "getYieldCode": {
        "methods": [
          "getBoardSeries"
        ],
        "properties": [
          "board"
        ]
      }
    }
  },
  "operator": {
    "className": "Operator",
    "instance": {
      "operator_add": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_ADDITIVE"
        ]
      },
      "operator_subtract": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_ADDITIVE"
        ]
      },
      "operator_multiply": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_ADDITIVE"
        ]
      },
      "operator_divide": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_ADDITIVE"
        ]
      },
      "operator_random": {
        "methods": [
          "addCode",
          "addSetupMainTop"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX",
          "board"
        ]
      },
      "operator_lt": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_RELATIONAL"
        ]
      },
      "operator_equals": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_EQUALITY"
        ]
      },
      "operator_lt_equals": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_RELATIONAL"
        ]
      },
      "operator_gt": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_RELATIONAL"
        ]
      },
      "operator_gt_equals": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_RELATIONAL"
        ]
      },
      "operator_and": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_LOGICAL_AND"
        ]
      },
      "operator_or": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_LOGICAL_OR"
        ]
      },
      "operator_not": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_PREFIX"
        ]
      },
      "operator_join": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_letter_of": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_length": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_contains": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_textsrobotseven": {
        "methods": [
          "addCode",
          "addInclude"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_textsrobotsevenNew": {
        "methods": [
          "addCode",
          "addInclude"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_mod": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_MULTIPLICATIVE"
        ]
      },
      "operator_round": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_mathop": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_MULTIPLICATIVE",
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_stringToNum": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_numToASCII": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_stringToASCII": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_numToString": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_map": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      },
      "operator_constrain": {
        "methods": [
          "addCode"
        ],
        "properties": [
          "ORDER_UNARY_POSTFIX"
        ]
      }
    },
    "static": {
      "getOpCode": {
        "methods": [],
        "properties": []
      },
      "getOpParameters": {
        "methods": [],
        "properties": []
      },
      "getOpParameters2": {
        "methods": [],
        "properties": []
      }
    }
  },
  "data": {
    "className": "Data",
    "instance": {
      "data_variable": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_setvariableto": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_changevariableby": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_string": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_setStringto": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_stringStartWith": {
        "methods": [
          "addCode",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_listcontents": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_addtolist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_deleteoflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_deletealloflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_insertatlist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_replaceitemoflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": []
      },
      "data_itemoflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_itemnumoflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_lengthoflist": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      },
      "data_listcontainsitem": {
        "methods": [
          "addCode",
          "addInclude",
          "addVariable",
          "transTextForVar"
        ],
        "properties": [
          "ORDER_ATOMIC"
        ]
      }
    },
    "static": {
      "getVariableName": {
        "methods": [
          "transTextForVar"
        ],
        "properties": []
      }
    }
  },
  "procedures": {
    "className": "Procedures",
    "instance": {
      "procedures_definition": {
        "methods": [
          "addCode",
          "addUserCustomFunction",
          "getUserCustomFunction",
          "transTextForVar"
        ],
        "properties": [
          "currentHeader"
        ]
      },
      "procedures_call": {
        "methods": [
          "addCode",
          "addUserCustomFunction",
          "getUserCustomFunction",
          "transTextForVar"
        ],
        "properties": []
      }
    },
    "static": {
      "typeJudgment": {
        "methods": [],
        "properties": []
      },
      "getFuncInfo": {
        "methods": [
          "transTextForVar"
        ],
        "properties": []
      },
      "getFuncArgsTypeArray": {
        "methods": [],
        "properties": []
      },
      "getVariablePrefix": {
        "methods": [],
        "properties": []
      }
    }
  }
});
