// Static source ABI; no Blockly implementation is loaded. See evidence/source-abi.json.
export const sourceAbi = {
  "control_loop": {
    "args": [
      {
        "name": "SUBSTACK",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "9a36c8f996317971a4992b7381c5818ec6602f1ed91da01f5a19df3de6bb1540"
  },
  "control_repeat": {
    "args": [
      {
        "name": "TIMES",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "SUBSTACK",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "059d22286d95a22e573b946489fc5edb82a18973b6186482fc02660facf3b80c"
  },
  "control_if": {
    "args": [
      {
        "name": "CONDITION",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      },
      {
        "name": "SUBSTACK",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "32d7335dcd0328ae2da582ceba8f0e34696597c2e3914e177df91bbc5b273489"
  },
  "control_if_else": {
    "args": [
      {
        "name": "CONDITION",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      },
      {
        "name": "SUBSTACK",
        "kind": "input_statement",
        "cppTypes": []
      },
      {
        "name": "SUBSTACK2",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "b8bc2ff9f10ada36896c8c95f4de836fa5975f25c535392d9509cf15b3423ec2"
  },
  "control_wait": {
    "args": [
      {
        "name": "DURATION",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "561e7069ee5f3da1e5b5de6262120c5fde106c30dabd5b976abed9d446115f8f"
  },
  "control_wait_until": {
    "args": [
      {
        "name": "CONDITION",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "aa43c53252974e543c7f2a13efbdbda59610b53a68790eaffbef0d836577dadb"
  },
  "control_repeat_until": {
    "args": [
      {
        "name": "CONDITION",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      },
      {
        "name": "SUBSTACK",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "c95228026f475406a8a58edb10e716a136609d1014471a065efe260975c629af"
  },
  "data_variable": {
    "args": [
      {
        "name": "VARIABLE",
        "kind": "field_variable_getter",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "8beb23bd31dcec1cdea051449f90b4570a6b1bd0fa0b961519649cfac2d4cba0"
  },
  "data_setvariableto": {
    "args": [
      {
        "name": "VARIABLE",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "dda5095af3f490b85388391302664d67336103c214734167ea3e7feef6770d31"
  },
  "data_changevariableby": {
    "args": [
      {
        "name": "VARIABLE",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "57965a4aa62baaa631f5f140ff291affa56567b2ab3f73d702f7feaa76e43ca9"
  },
  "data_string": {
    "args": [
      {
        "name": "STRING",
        "kind": "field_variable_getter",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "3f100d971e658e41af9109840d0f431f7d4f64945ba127da035499dab46ac8ff"
  },
  "data_setStringto": {
    "args": [
      {
        "name": "STRING",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "55d0800b9a7788918342fdcbf98666901f1b4008d76081bf637000be7cc0d28d"
  },
  "data_stringStartWith": {
    "args": [
      {
        "name": "STRING",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "8a7b7f70b6845e82f32fab286421648cb85b3a872181dd57d004e9795cd846be"
  },
  "data_listcontents": {
    "args": [
      {
        "name": "LIST",
        "kind": "field_variable_getter",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "054afc43ab3c360f709486151463e6d1f6a5a508e19ac01cb8b7c6338480eeb5"
  },
  "data_addtolist": {
    "args": [
      {
        "name": "ITEM",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "692974a8f03db2f8838bc75d5a0f55f5a2bda302f93e1a57d2c77e8d7a9e4ab8"
  },
  "data_deleteoflist": {
    "args": [
      {
        "name": "INDEX",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "BOOL"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "b7e246c8d748da2e40665733e28f6d8389002abdbdf09afd04f3a6b8b1284e13"
  },
  "data_deletealloflist": {
    "args": [
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "2115eafe5b2cfdece273b4fb10ee8d2ecb679266b43f853094c8c579fb71c760"
  },
  "data_insertatlist": {
    "args": [
      {
        "name": "ITEM",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      },
      {
        "name": "INDEX",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "BOOL"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "6b4f20e6cb18dfa287b1edb8afb1bb9d641c610e0965914b0d63d6057c676583"
  },
  "data_replaceitemoflist": {
    "args": [
      {
        "name": "INDEX",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "BOOL"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "ITEM",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "315a03f4176c60fc2ad70d41877f5f6de6e1fcfa588c37cca072c8111477f72a"
  },
  "data_itemoflist": {
    "args": [
      {
        "name": "INDEX",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "BOOL"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "505deea5a92f1bb4711fb4cd41d94cc3f66daca0e057f9beb759165784312859"
  },
  "data_itemnumoflist": {
    "args": [
      {
        "name": "ITEM",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      },
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "cee70c9b2bf16e92241a558a67f74baf4d79b4f98812d77662f2a22765f0d9c9"
  },
  "data_lengthoflist": {
    "args": [
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "821f59d72f733f613636167e59a5f405358a3dce02bd0ff6798d04d78e664c55"
  },
  "data_listcontainsitem": {
    "args": [
      {
        "name": "LIST",
        "kind": "field_variable",
        "cppTypes": []
      },
      {
        "name": "ITEM",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "8ab5e1db196a1c6e7e26031a1603b549bf22a6f4e39de30567f0401bc4699939"
  },
  "operator_add": {
    "args": [
      {
        "name": "NUM1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "NUM2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "72305a5924c54c5817869a07b1c726f2b87026c6ef59a39ef9a0d05c729a0a44"
  },
  "operator_subtract": {
    "args": [
      {
        "name": "NUM1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "NUM2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "cd3067fd00f95fd8f873347a22d7d79e1b0fbeacb8c6570bdbd979edcbe46c07"
  },
  "operator_multiply": {
    "args": [
      {
        "name": "NUM1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "NUM2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "9fb8a7039631b1867d2057e8af780f0f5c656a5d22fabf14bb48151a0abf8fc4"
  },
  "operator_divide": {
    "args": [
      {
        "name": "NUM1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "NUM2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "6d615921d944f7950adb6bfc2c232850329efe7099a21701ef7fdd697c102421"
  },
  "operator_random": {
    "args": [
      {
        "name": "FROM",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "TO",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "be33b13807cc44495180d3955435de93a9da6c62ca969c7e36a3b21d8a083f79"
  },
  "operator_lt": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "ba4c2e92e468dd80281d204e56689be71f3927e3ea61871e728b05137e976bc5"
  },
  "operator_lt_equals": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "39f86e5264109894b31318c63c3d7d17fe5d170a4c1beb73bee4600680306fad"
  },
  "operator_equals": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "474c9b3868287c974b05cd37dad4d098b2b7f5cd39c21bd7ae03bba2a54ad5f2"
  },
  "operator_gt_equals": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "0587e1d25a77075f21bcf5ff3312c644a5f2635ab43db616e2db54952cfc577f"
  },
  "operator_gt": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "08d08b75f81b422d200a7e4d4c9ed1e3ed664f692d0659b418e99c1751547b5a"
  },
  "operator_and": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "4aee8992e6c8016f77d8dde5b6c4b150c3a62520ce8a954a79516e4adee5c0c9"
  },
  "operator_or": {
    "args": [
      {
        "name": "OPERAND1",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      },
      {
        "name": "OPERAND2",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "a1e91029e6b46bb5a95e3ae872b78ba90a8133d7c91e5b842677cca1bb628cdf"
  },
  "operator_not": {
    "args": [
      {
        "name": "OPERAND",
        "kind": "input_value",
        "cppTypes": [
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "debc70fa265e8c175110c5167117b271e48466add4b00d4acf828b6e1c9e6a7e"
  },
  "operator_textsrobotseven": {
    "args": [
      {
        "name": "STRING1",
        "kind": "input_value",
        "cppTypes": [
          "STRING"
        ]
      },
      {
        "name": "LIST1",
        "kind": "field_dropdown",
        "cppTypes": [],
        "values": [
          "first",
          "last"
        ]
      },
      {
        "name": "STRING2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "LIST2",
        "kind": "field_dropdown",
        "cppTypes": [],
        "values": [
          "first",
          "last"
        ]
      },
      {
        "name": "STRING3",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "aaed1c5265f0d0c6f72c3a41155134df5503043b56bcb94ac4522afa336ca987"
  },
  "operator_textsrobotsevenNew": {
    "args": [
      {
        "name": "STRING1",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "STRING2",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "LIST1",
        "kind": "field_dropdown",
        "cppTypes": [],
        "values": [
          "first",
          "last"
        ]
      }
    ],
    "descriptorSha256": "966d10f4b85029ed9aa2981a3890673d3c63aa6ce82d7d4cd3fee4345bfa766d"
  },
  "operator_join": {
    "args": [
      {
        "name": "STRING1",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "STRING2",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "a01a2433ed0a0ca567147ae4b494af59e2b3303cd7803041cd8b20abad0c681d"
  },
  "operator_letter_of": {
    "args": [
      {
        "name": "LETTER",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "STRING",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "90c266d626c36dbd16b6638d7e5f9d3de90fc48b2fb87f2189a098f008b6cc3c"
  },
  "operator_length": {
    "args": [
      {
        "name": "STRING",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "89b3dbc13dc2983bff5785a6ed1a61b72781fa8ad9c0a37c51f91f43426e5f5a"
  },
  "operator_contains": {
    "args": [
      {
        "name": "STRING1",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "STRING2",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "0c3f3a40f66e8fc929cc4a4210a44581dca6817b570287219394b0db4a6f9f96"
  },
  "operator_mod": {
    "args": [
      {
        "name": "NUM1",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "NUM2",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "f5eb1a50f2ccfe1ef6e38e5a58f875499e4f6669e4d3557f0c529fc1fc113187"
  },
  "operator_round": {
    "args": [
      {
        "name": "NUM",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "82baa6b8e7851e0de6869954bb3caebbcb068545fad3147a1f006823dc7e28a3"
  },
  "operator_mathop": {
    "args": [
      {
        "name": "OPERATOR",
        "kind": "field_dropdown",
        "cppTypes": [],
        "values": [
          "abs",
          "floor",
          "ceiling",
          "sqrt",
          "sin",
          "cos",
          "tan",
          "asin",
          "acos",
          "atan",
          "ln",
          "log",
          "e ^",
          "10 ^"
        ]
      },
      {
        "name": "NUM",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "f9617ed3850409da4a7c57784c6653445c1d0046fb3d0165ef72df574af0a51a"
  },
  "operator_map": {
    "args": [
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "FROMLOW",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "FROMHIGH",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "TOLOW",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "TOHIGH",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "d94abb6c2ca03a490107d4ca7e753b4af90f287015f98e7c52d6437b5d666422"
  },
  "operator_constrain": {
    "args": [
      {
        "name": "VALUE",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "MIN",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      },
      {
        "name": "MAX",
        "kind": "input_value",
        "cppTypes": [
          "INT32_T",
          "UINT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "1a877a5da02788d30f75d407b3e98eee048f1b05fd1937c099d442fe812108cd"
  },
  "operator_stringToNum": {
    "args": [
      {
        "name": "STRING",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL",
          "STRING"
        ]
      },
      {
        "name": "TYPE",
        "kind": "field_dropdown",
        "cppTypes": [],
        "values": [
          "Integer",
          "Decimal"
        ]
      }
    ],
    "descriptorSha256": "a9a78b2c4ef40a955a6fd66ad9fe190b388e9d6f1139c3cd1779ddade80b6472"
  },
  "operator_numToASCII": {
    "args": [
      {
        "name": "NUM",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "044e4e977f8dc102ccace8d122e8a49a05a209f5528bce41ef5dd33a7ae9f667"
  },
  "operator_stringToASCII": {
    "args": [
      {
        "name": "STRING",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "STRING"
        ]
      }
    ],
    "descriptorSha256": "754a4ebdd7fee9ea6178a6755c1abf845f01fcf0229a8897164149c3041653f5"
  },
  "operator_numToString": {
    "args": [
      {
        "name": "NUM",
        "kind": "input_value",
        "cppTypes": [
          "UINT32_T",
          "INT32_T",
          "FLOAT",
          "BOOL"
        ]
      }
    ],
    "descriptorSha256": "3ce4652b332cb4aafef0bbadfe8e06c0b4f737ea10108bda2556fb4600dc6fc1"
  },
  "procedures_definition": {
    "args": [
      {
        "name": "custom_block",
        "kind": "input_statement",
        "cppTypes": []
      }
    ],
    "descriptorSha256": "c3c59118356c4e4a945e17e5d70c9dfe262d3456562872c2fcecd9ad0db589e6"
  },
  "procedures_call": {
    "args": [],
    "descriptorSha256": "4e57df15bb9533b699a60557a52388c0b81a02fbb8f51a3374d2335548c618ab"
  }
};
