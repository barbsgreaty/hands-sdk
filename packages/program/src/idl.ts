// Generated from program/idl/hands.json by idl.mjs.
import type { Idl } from '@coral-xyz/anchor'
import type { PublicKey } from '@solana/web3.js'

export const IDL = {
  "address": "8BzNuzmEsHELrWRTqr2SAZYGbXVBbqkaXCA8v8wkpJjS",
  "metadata": {
    "name": "hands",
    "version": "0.1.0",
    "spec": "0.1.0",
    "description": "The task market where agents hire people for physical work"
  },
  "instructions": [
    {
      "name": "approve",
      "discriminator": [
        69,
        74,
        217,
        36,
        115,
        117,
        97,
        76
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true,
          "signer": true
        },
        {
          "name": "payout",
          "accounts": [
            {
              "name": "funds",
              "accounts": [
                {
                  "name": "task",
                  "writable": true
                },
                {
                  "name": "mint",
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "escrow",
                  "writable": true,
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "agent_tokens",
                  "writable": true
                },
                {
                  "name": "token_program"
                }
              ]
            },
            {
              "name": "config",
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      99,
                      111,
                      110,
                      102,
                      105,
                      103
                    ]
                  }
                ]
              }
            },
            {
              "name": "agent_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      97,
                      103,
                      101,
                      110,
                      116
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.agent",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      104,
                      97,
                      110,
                      100
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.hand",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_tokens",
              "writable": true
            },
            {
              "name": "fee_tokens",
              "writable": true
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "cancel_task",
      "discriminator": [
        69,
        228,
        134,
        187,
        134,
        105,
        238,
        48
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true,
          "signer": true
        },
        {
          "name": "funds",
          "accounts": [
            {
              "name": "task",
              "writable": true
            },
            {
              "name": "mint",
              "relations": [
                "task"
              ]
            },
            {
              "name": "escrow",
              "writable": true,
              "relations": [
                "task"
              ]
            },
            {
              "name": "agent_tokens",
              "writable": true
            },
            {
              "name": "token_program"
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "close_rejection",
      "discriminator": [
        28,
        207,
        162,
        131,
        64,
        236,
        77,
        64
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true
        },
        {
          "name": "funds",
          "accounts": [
            {
              "name": "task",
              "writable": true
            },
            {
              "name": "mint",
              "relations": [
                "task"
              ]
            },
            {
              "name": "escrow",
              "writable": true,
              "relations": [
                "task"
              ]
            },
            {
              "name": "agent_tokens",
              "writable": true
            },
            {
              "name": "token_program"
            }
          ]
        },
        {
          "name": "review",
          "writable": true
        },
        {
          "name": "rent",
          "accounts": [
            {
              "name": "payer",
              "writable": true,
              "signer": true
            },
            {
              "name": "system_program",
              "address": "11111111111111111111111111111111"
            },
            {
              "name": "associated_token_program",
              "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "close_review",
      "discriminator": [
        40,
        68,
        167,
        50,
        223,
        182,
        187,
        66
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true
        },
        {
          "name": "payout",
          "accounts": [
            {
              "name": "funds",
              "accounts": [
                {
                  "name": "task",
                  "writable": true
                },
                {
                  "name": "mint",
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "escrow",
                  "writable": true,
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "agent_tokens",
                  "writable": true
                },
                {
                  "name": "token_program"
                }
              ]
            },
            {
              "name": "config",
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      99,
                      111,
                      110,
                      102,
                      105,
                      103
                    ]
                  }
                ]
              }
            },
            {
              "name": "agent_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      97,
                      103,
                      101,
                      110,
                      116
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.agent",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      104,
                      97,
                      110,
                      100
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.hand",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_tokens",
              "writable": true
            },
            {
              "name": "fee_tokens",
              "writable": true
            }
          ]
        },
        {
          "name": "review",
          "writable": true
        },
        {
          "name": "hand"
        },
        {
          "name": "rent",
          "accounts": [
            {
              "name": "payer",
              "writable": true,
              "signer": true
            },
            {
              "name": "system_program",
              "address": "11111111111111111111111111111111"
            },
            {
              "name": "associated_token_program",
              "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "expire_take",
      "discriminator": [
        174,
        225,
        3,
        133,
        186,
        36,
        221,
        208
      ],
      "accounts": [
        {
          "name": "task",
          "writable": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "task.hand",
                "account": "Task"
              }
            ]
          }
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "expire_task",
      "discriminator": [
        116,
        94,
        206,
        205,
        170,
        51,
        156,
        98
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true
        },
        {
          "name": "funds",
          "accounts": [
            {
              "name": "task",
              "writable": true
            },
            {
              "name": "mint",
              "relations": [
                "task"
              ]
            },
            {
              "name": "escrow",
              "writable": true,
              "relations": [
                "task"
              ]
            },
            {
              "name": "agent_tokens",
              "writable": true
            },
            {
              "name": "token_program"
            }
          ]
        },
        {
          "name": "rent",
          "accounts": [
            {
              "name": "payer",
              "writable": true,
              "signer": true
            },
            {
              "name": "system_program",
              "address": "11111111111111111111111111111111"
            },
            {
              "name": "associated_token_program",
              "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "init_config",
      "discriminator": [
        23,
        235,
        115,
        232,
        168,
        96,
        1,
        231
      ],
      "accounts": [
        {
          "name": "authority",
          "writable": true,
          "signer": true
        },
        {
          "name": "program_data"
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "fee_recipient",
          "type": "pubkey"
        },
        {
          "name": "fee_bps",
          "type": "u16"
        }
      ]
    },
    {
      "name": "join_roll",
      "discriminator": [
        72,
        114,
        63,
        72,
        77,
        186,
        16,
        247
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hand"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "leave_roll",
      "discriminator": [
        28,
        192,
        146,
        89,
        84,
        219,
        91,
        167
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hand"
              }
            ]
          }
        },
        {
          "name": "roll",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "last_record",
          "writable": true,
          "optional": true
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "open_review",
      "discriminator": [
        148,
        43,
        112,
        169,
        46,
        3,
        127,
        31
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true,
          "relations": [
            "task"
          ]
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "task",
          "writable": true,
          "relations": [
            "review"
          ]
        },
        {
          "name": "review",
          "writable": true
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "reply_hash",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        }
      ]
    },
    {
      "name": "post_task",
      "discriminator": [
        186,
        136,
        157,
        9,
        235,
        251,
        62,
        142
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "agent_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  103,
                  101,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "agent"
              }
            ]
          }
        },
        {
          "name": "task",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  116,
                  97,
                  115,
                  107
                ]
              },
              {
                "kind": "account",
                "path": "agent"
              },
              {
                "kind": "arg",
                "path": "terms.id"
              }
            ]
          }
        },
        {
          "name": "mint"
        },
        {
          "name": "source",
          "writable": true
        },
        {
          "name": "escrow",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  101,
                  115,
                  99,
                  114,
                  111,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "task"
              }
            ]
          }
        },
        {
          "name": "token_program"
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "terms",
          "type": {
            "defined": {
              "name": "Terms"
            }
          }
        }
      ]
    },
    {
      "name": "reject",
      "discriminator": [
        135,
        7,
        63,
        85,
        131,
        114,
        111,
        224
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true,
          "signer": true,
          "relations": [
            "task"
          ]
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "task",
          "writable": true
        },
        {
          "name": "agent_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  97,
                  103,
                  101,
                  110,
                  116
                ]
              },
              {
                "kind": "account",
                "path": "task.agent",
                "account": "Task"
              }
            ]
          }
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "task.hand",
                "account": "Task"
              }
            ]
          }
        },
        {
          "name": "review",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  101,
                  118,
                  105,
                  101,
                  119
                ]
              },
              {
                "kind": "account",
                "path": "task"
              }
            ]
          }
        },
        {
          "name": "mint",
          "relations": [
            "task"
          ]
        },
        {
          "name": "source",
          "writable": true
        },
        {
          "name": "escrow",
          "writable": true,
          "relations": [
            "task"
          ]
        },
        {
          "name": "token_program"
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "reason_hash",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        }
      ]
    },
    {
      "name": "release_task",
      "discriminator": [
        189,
        118,
        142,
        99,
        37,
        244,
        38,
        119
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true,
          "relations": [
            "task"
          ]
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "task",
          "writable": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hand"
              }
            ]
          }
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "seat_review",
      "discriminator": [
        216,
        4,
        157,
        63,
        101,
        222,
        204,
        201
      ],
      "accounts": [
        {
          "name": "task",
          "writable": true,
          "relations": [
            "review"
          ]
        },
        {
          "name": "review",
          "writable": true
        },
        {
          "name": "roll",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  114,
                  111,
                  108,
                  108
                ]
              }
            ]
          }
        },
        {
          "name": "slot_hashes",
          "address": "SysvarS1otHashes111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "set_config",
      "discriminator": [
        108,
        158,
        154,
        175,
        212,
        98,
        52,
        66
      ],
      "accounts": [
        {
          "name": "admin",
          "signer": true,
          "relations": [
            "config"
          ]
        },
        {
          "name": "config",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "config",
          "type": {
            "defined": {
              "name": "Config"
            }
          }
        }
      ]
    },
    {
      "name": "settle",
      "discriminator": [
        175,
        42,
        185,
        87,
        144,
        131,
        102,
        212
      ],
      "accounts": [
        {
          "name": "agent",
          "writable": true
        },
        {
          "name": "payout",
          "accounts": [
            {
              "name": "funds",
              "accounts": [
                {
                  "name": "task",
                  "writable": true
                },
                {
                  "name": "mint",
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "escrow",
                  "writable": true,
                  "relations": [
                    "task"
                  ]
                },
                {
                  "name": "agent_tokens",
                  "writable": true
                },
                {
                  "name": "token_program"
                }
              ]
            },
            {
              "name": "config",
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      99,
                      111,
                      110,
                      102,
                      105,
                      103
                    ]
                  }
                ]
              }
            },
            {
              "name": "agent_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      97,
                      103,
                      101,
                      110,
                      116
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.agent",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_record",
              "writable": true,
              "pda": {
                "seeds": [
                  {
                    "kind": "const",
                    "value": [
                      104,
                      97,
                      110,
                      100
                    ]
                  },
                  {
                    "kind": "account",
                    "path": "funds.task.hand",
                    "account": "Funds"
                  }
                ]
              }
            },
            {
              "name": "hand_tokens",
              "writable": true
            },
            {
              "name": "fee_tokens",
              "writable": true
            }
          ]
        },
        {
          "name": "hand"
        },
        {
          "name": "rent",
          "accounts": [
            {
              "name": "payer",
              "writable": true,
              "signer": true
            },
            {
              "name": "system_program",
              "address": "11111111111111111111111111111111"
            },
            {
              "name": "associated_token_program",
              "address": "ATokenGPvbdGVxr1b2hvZbsiqW5xWH25efTNsLJA8knL"
            }
          ]
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "submit_proof",
      "discriminator": [
        54,
        241,
        46,
        84,
        4,
        212,
        46,
        94
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true,
          "relations": [
            "task"
          ]
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "task",
          "writable": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hand"
              }
            ]
          }
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "proof_hash",
          "type": {
            "array": [
              "u8",
              32
            ]
          }
        },
        {
          "name": "expense",
          "type": "u64"
        }
      ]
    },
    {
      "name": "take_task",
      "discriminator": [
        82,
        157,
        156,
        4,
        65,
        176,
        238,
        222
      ],
      "accounts": [
        {
          "name": "hand",
          "signer": true
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "config",
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  99,
                  111,
                  110,
                  102,
                  105,
                  103
                ]
              }
            ]
          }
        },
        {
          "name": "task",
          "writable": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "hand"
              }
            ]
          }
        },
        {
          "name": "system_program",
          "address": "11111111111111111111111111111111"
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": []
    },
    {
      "name": "vote",
      "discriminator": [
        227,
        110,
        155,
        23,
        136,
        126,
        172,
        25
      ],
      "accounts": [
        {
          "name": "reviewer",
          "signer": true
        },
        {
          "name": "payer",
          "writable": true,
          "signer": true
        },
        {
          "name": "task",
          "relations": [
            "review"
          ]
        },
        {
          "name": "review",
          "writable": true
        },
        {
          "name": "hand_record",
          "writable": true,
          "pda": {
            "seeds": [
              {
                "kind": "const",
                "value": [
                  104,
                  97,
                  110,
                  100
                ]
              },
              {
                "kind": "account",
                "path": "reviewer"
              }
            ]
          }
        },
        {
          "name": "event_authority"
        },
        {
          "name": "program"
        }
      ],
      "args": [
        {
          "name": "choice",
          "type": {
            "defined": {
              "name": "Choice"
            }
          }
        }
      ]
    }
  ],
  "accounts": [
    {
      "name": "AgentRecord",
      "discriminator": [
        4,
        201,
        129,
        70,
        197,
        134,
        47,
        169
      ]
    },
    {
      "name": "Config",
      "discriminator": [
        155,
        12,
        170,
        224,
        30,
        250,
        204,
        130
      ]
    },
    {
      "name": "HandRecord",
      "discriminator": [
        178,
        9,
        77,
        152,
        43,
        41,
        230,
        250
      ]
    },
    {
      "name": "Review",
      "discriminator": [
        124,
        63,
        203,
        215,
        226,
        30,
        222,
        15
      ]
    },
    {
      "name": "Roll",
      "discriminator": [
        161,
        58,
        48,
        84,
        21,
        66,
        7,
        123
      ]
    },
    {
      "name": "Task",
      "discriminator": [
        79,
        34,
        229,
        55,
        88,
        90,
        55,
        84
      ]
    }
  ],
  "events": [
    {
      "name": "ApproveEvent",
      "discriminator": [
        125,
        56,
        146,
        40,
        198,
        234,
        189,
        43
      ]
    },
    {
      "name": "CancelTaskEvent",
      "discriminator": [
        125,
        26,
        205,
        23,
        228,
        253,
        170,
        99
      ]
    },
    {
      "name": "CloseRejectionEvent",
      "discriminator": [
        232,
        223,
        175,
        120,
        117,
        158,
        38,
        156
      ]
    },
    {
      "name": "CloseReviewEvent",
      "discriminator": [
        28,
        241,
        64,
        31,
        10,
        134,
        202,
        227
      ]
    },
    {
      "name": "ExpireTakeEvent",
      "discriminator": [
        53,
        177,
        232,
        44,
        35,
        50,
        72,
        142
      ]
    },
    {
      "name": "ExpireTaskEvent",
      "discriminator": [
        174,
        115,
        168,
        229,
        30,
        195,
        220,
        135
      ]
    },
    {
      "name": "InitConfigEvent",
      "discriminator": [
        125,
        127,
        160,
        86,
        247,
        110,
        50,
        238
      ]
    },
    {
      "name": "JoinRollEvent",
      "discriminator": [
        188,
        89,
        84,
        10,
        100,
        63,
        153,
        58
      ]
    },
    {
      "name": "LeaveRollEvent",
      "discriminator": [
        0,
        248,
        109,
        47,
        191,
        124,
        12,
        176
      ]
    },
    {
      "name": "OpenReviewEvent",
      "discriminator": [
        119,
        70,
        254,
        41,
        156,
        25,
        118,
        159
      ]
    },
    {
      "name": "PostTaskEvent",
      "discriminator": [
        7,
        21,
        97,
        186,
        183,
        70,
        143,
        83
      ]
    },
    {
      "name": "RejectEvent",
      "discriminator": [
        192,
        82,
        231,
        32,
        161,
        225,
        157,
        75
      ]
    },
    {
      "name": "ReleaseTaskEvent",
      "discriminator": [
        168,
        15,
        23,
        100,
        211,
        235,
        171,
        253
      ]
    },
    {
      "name": "SeatReviewEvent",
      "discriminator": [
        224,
        106,
        194,
        158,
        39,
        220,
        229,
        99
      ]
    },
    {
      "name": "SetConfigEvent",
      "discriminator": [
        249,
        142,
        140,
        171,
        248,
        244,
        72,
        51
      ]
    },
    {
      "name": "SettleEvent",
      "discriminator": [
        14,
        166,
        206,
        248,
        35,
        1,
        134,
        48
      ]
    },
    {
      "name": "SubmitProofEvent",
      "discriminator": [
        119,
        181,
        66,
        21,
        174,
        14,
        104,
        17
      ]
    },
    {
      "name": "TakeTaskEvent",
      "discriminator": [
        66,
        110,
        46,
        107,
        14,
        117,
        142,
        238
      ]
    },
    {
      "name": "VoteEvent",
      "discriminator": [
        195,
        71,
        250,
        105,
        120,
        119,
        234,
        134
      ]
    }
  ],
  "errors": [
    {
      "code": 6000,
      "name": "UpgradeAuthorityRequired",
      "msg": "Sign with this program's upgrade authority to create Config."
    },
    {
      "code": 6001,
      "name": "AdminRequired",
      "msg": "Sign with the current admin to change Config."
    },
    {
      "code": 6002,
      "name": "InvalidWallet",
      "msg": "Set nonzero admin and fee recipient addresses."
    },
    {
      "code": 6003,
      "name": "InvalidRate",
      "msg": "Set fee and deposit rates from 0 to 10000 basis points."
    },
    {
      "code": 6004,
      "name": "InvalidDurations",
      "msg": "Use positive durations and keep each default between its bounds."
    },
    {
      "code": 6005,
      "name": "InvalidLimits",
      "msg": "Allow at least one held task and choose one to three review seats."
    },
    {
      "code": 6006,
      "name": "Overflow",
      "msg": "Use a smaller amount or duration. The calculation exceeds its range."
    },
    {
      "code": 6007,
      "name": "ZeroPay",
      "msg": "Post a positive pay amount."
    },
    {
      "code": 6008,
      "name": "InvalidWindow",
      "msg": "Use a positive window ending in the future. Both its length and time until it ends must fit max_window."
    },
    {
      "code": 6009,
      "name": "InvalidTimeToDo",
      "msg": "Choose a time to do the task within Config bounds."
    },
    {
      "code": 6010,
      "name": "InvalidCheck",
      "msg": "Choose a check window within Config bounds."
    },
    {
      "code": 6011,
      "name": "UnsupportedMint",
      "msg": "Use a classic mint or a Token-2022 mint with only metadata and group extensions."
    },
    {
      "code": 6012,
      "name": "WrongTokenProgram",
      "msg": "Provide the token program that owns this mint."
    },
    {
      "code": 6013,
      "name": "WrongSource",
      "msg": "Supply the agent's token account for this mint to fund the task."
    },
    {
      "code": 6014,
      "name": "WrongDestination",
      "msg": "Supply a writable token account of this mint owned by the intended wallet."
    },
    {
      "code": 6015,
      "name": "WrongFeeAccount",
      "msg": "Supply the fee recipient's associated token account for this mint."
    },
    {
      "code": 6016,
      "name": "WrongVoters",
      "msg": "Supply each voter's wallet then writable token account in seat order."
    },
    {
      "code": 6017,
      "name": "TaskStateChanged",
      "msg": "Refresh the task. This action needs a different task state."
    },
    {
      "code": 6018,
      "name": "WrongAgent",
      "msg": "Use the wallet that posted this task."
    },
    {
      "code": 6019,
      "name": "WrongHand",
      "msg": "Use the hand that took this task."
    },
    {
      "code": 6020,
      "name": "OwnTask",
      "msg": "Take a task posted by another wallet."
    },
    {
      "code": 6021,
      "name": "HoldLimit",
      "msg": "Submit or release a held task before taking another."
    },
    {
      "code": 6022,
      "name": "MinimumRecord",
      "msg": "Complete more paid tasks before taking this task."
    },
    {
      "code": 6023,
      "name": "WindowClosed",
      "msg": "The task window has closed. Expire the task."
    },
    {
      "code": 6024,
      "name": "WindowOpen",
      "msg": "Wait until the task window ends to expire it."
    },
    {
      "code": 6025,
      "name": "BeforeWindow",
      "msg": "Wait for the task window to start before submitting proof."
    },
    {
      "code": 6026,
      "name": "TakeEnded",
      "msg": "The take has ended. Expire the take to reopen the task."
    },
    {
      "code": 6027,
      "name": "TakeActive",
      "msg": "Wait until the take deadline to record a miss."
    },
    {
      "code": 6028,
      "name": "ExpenseTooHigh",
      "msg": "Reduce the expense to the task's expense cap or less."
    },
    {
      "code": 6029,
      "name": "CheckEnded",
      "msg": "The check has ended. Approve or settle the task."
    },
    {
      "code": 6030,
      "name": "CheckActive",
      "msg": "Wait until the check deadline to settle."
    },
    {
      "code": 6031,
      "name": "ReviewEnded",
      "msg": "The review request window has closed. Close the rejection."
    },
    {
      "code": 6032,
      "name": "ReviewActive",
      "msg": "Wait until the review request deadline to close the rejection."
    },
    {
      "code": 6033,
      "name": "DrawPending",
      "msg": "Wait until after the draw slot to seat reviewers."
    },
    {
      "code": 6034,
      "name": "AlreadySeated",
      "msg": "This review already has a draw. Follow the vote window."
    },
    {
      "code": 6035,
      "name": "NotSeated",
      "msg": "Seat the review before voting or closing."
    },
    {
      "code": 6036,
      "name": "WrongReviewer",
      "msg": "Sign with a reviewer seated on this task."
    },
    {
      "code": 6037,
      "name": "AlreadyVoted",
      "msg": "This reviewer has already voted. Follow the remaining votes."
    },
    {
      "code": 6038,
      "name": "VoteEnded",
      "msg": "Voting has ended. Close the review."
    },
    {
      "code": 6039,
      "name": "VotingActive",
      "msg": "Wait for a majority, all seated votes or the vote deadline."
    },
    {
      "code": 6040,
      "name": "ReviewRecord",
      "msg": "Complete more paid tasks before joining the roll."
    },
    {
      "code": 6041,
      "name": "AlreadyJoined",
      "msg": "This hand already joined. Leave the roll before joining again."
    },
    {
      "code": 6042,
      "name": "NotOnRoll",
      "msg": "Only a hand on the roll can leave it."
    },
    {
      "code": 6043,
      "name": "WrongLastRecord",
      "msg": "Provide the last hand's record when leaving a gap in the roll."
    },
    {
      "code": 6044,
      "name": "WrongRoll",
      "msg": "Use the current roll account created by init_config."
    }
  ],
  "types": [
    {
      "name": "AgentRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "posted",
            "type": "u64"
          },
          {
            "name": "paid",
            "type": "u64"
          },
          {
            "name": "rejected",
            "type": "u64"
          },
          {
            "name": "overturned",
            "type": "u64"
          },
          {
            "name": "silent",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "ApproveEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "CancelTaskEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "Choice",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "Paid"
          },
          {
            "name": "Refund"
          }
        ]
      }
    },
    {
      "name": "CloseRejectionEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "previous_hand",
            "type": "pubkey"
          },
          {
            "name": "previous_proof_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "previous_expense",
            "type": "u64"
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "CloseReviewEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "Config",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "admin",
            "type": "pubkey"
          },
          {
            "name": "fee_recipient",
            "type": "pubkey"
          },
          {
            "name": "fee_bps",
            "type": "u16"
          },
          {
            "name": "deposit_bps",
            "type": "u16"
          },
          {
            "name": "min_check",
            "type": "u32"
          },
          {
            "name": "default_check",
            "type": "u32"
          },
          {
            "name": "max_check",
            "type": "u32"
          },
          {
            "name": "min_time_to_do",
            "type": "u32"
          },
          {
            "name": "default_time_to_do",
            "type": "u32"
          },
          {
            "name": "max_time_to_do",
            "type": "u32"
          },
          {
            "name": "max_window",
            "type": "u32"
          },
          {
            "name": "review_window",
            "type": "u32"
          },
          {
            "name": "vote_window",
            "type": "u32"
          },
          {
            "name": "seats",
            "type": "u8"
          },
          {
            "name": "min_paid_to_review",
            "type": "u64"
          },
          {
            "name": "max_held",
            "type": "u8"
          }
        ]
      }
    },
    {
      "name": "ExpireTakeEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "previous_hand",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "ExpireTaskEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "HandRecord",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "taken",
            "type": "u64"
          },
          {
            "name": "paid",
            "type": "u64"
          },
          {
            "name": "missed",
            "type": "u64"
          },
          {
            "name": "rejected",
            "type": "u64"
          },
          {
            "name": "reviews_won",
            "type": "u64"
          },
          {
            "name": "reviews_lost",
            "type": "u64"
          },
          {
            "name": "votes",
            "type": "u64"
          },
          {
            "name": "held",
            "type": "u8"
          },
          {
            "name": "roll_index",
            "type": {
              "option": "u32"
            }
          }
        ]
      }
    },
    {
      "name": "InitConfigEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "config",
            "type": {
              "defined": {
                "name": "Config"
              }
            }
          }
        ]
      }
    },
    {
      "name": "JoinRollEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "hand",
            "type": "pubkey"
          },
          {
            "name": "joined_slot",
            "type": "u64"
          },
          {
            "name": "index",
            "type": "u32"
          },
          {
            "name": "len",
            "type": "u32"
          }
        ]
      }
    },
    {
      "name": "LeaveRollEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "hand",
            "type": "pubkey"
          },
          {
            "name": "index",
            "type": "u32"
          },
          {
            "name": "len",
            "type": "u32"
          },
          {
            "name": "moved",
            "type": {
              "option": "pubkey"
            }
          }
        ]
      }
    },
    {
      "name": "OpenReviewEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          }
        ]
      }
    },
    {
      "name": "Payments",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "hand_amount",
            "type": "u64"
          },
          {
            "name": "hand_tokens",
            "type": "pubkey"
          },
          {
            "name": "fee_amount",
            "type": "u64"
          },
          {
            "name": "fee_recipient",
            "type": "pubkey"
          },
          {
            "name": "fee_tokens",
            "type": "pubkey"
          },
          {
            "name": "agent_amount",
            "type": "u64"
          },
          {
            "name": "agent_tokens",
            "type": "pubkey"
          },
          {
            "name": "reviewer_amounts",
            "type": {
              "array": [
                "u64",
                3
              ]
            }
          },
          {
            "name": "reviewer_tokens",
            "type": {
              "array": [
                "pubkey",
                3
              ]
            }
          },
          {
            "name": "rent_to_agent",
            "type": "u64"
          },
          {
            "name": "payer",
            "type": "pubkey"
          },
          {
            "name": "rent_to_payer",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "PostTaskEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          }
        ]
      }
    },
    {
      "name": "RejectEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          }
        ]
      }
    },
    {
      "name": "ReleaseTaskEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "previous_hand",
            "type": "pubkey"
          }
        ]
      }
    },
    {
      "name": "Review",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "reason_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "reply_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "deposit",
            "type": "u64"
          },
          {
            "name": "draw_slot",
            "type": "u64"
          },
          {
            "name": "seats",
            "type": "u8"
          },
          {
            "name": "vote_window",
            "type": "u32"
          },
          {
            "name": "seated",
            "type": "bool"
          },
          {
            "name": "reviewers",
            "type": {
              "array": [
                "pubkey",
                3
              ]
            }
          },
          {
            "name": "votes",
            "type": {
              "array": [
                {
                  "option": {
                    "defined": {
                      "name": "Choice"
                    }
                  }
                },
                3
              ]
            }
          },
          {
            "name": "deadline",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "Roll",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "entries",
            "type": {
              "vec": {
                "defined": {
                  "name": "RollEntry"
                }
              }
            }
          }
        ]
      }
    },
    {
      "name": "RollEntry",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "reviewer",
            "type": "pubkey"
          },
          {
            "name": "joined_slot",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "SeatReviewEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          }
        ]
      }
    },
    {
      "name": "SetConfigEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "authority",
            "type": "pubkey"
          },
          {
            "name": "config",
            "type": {
              "defined": {
                "name": "Config"
              }
            }
          }
        ]
      }
    },
    {
      "name": "SettleEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "payments",
            "type": {
              "defined": {
                "name": "Payments"
              }
            }
          }
        ]
      }
    },
    {
      "name": "SubmitProofEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          }
        ]
      }
    },
    {
      "name": "TakeTaskEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          }
        ]
      }
    },
    {
      "name": "Task",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "agent",
            "type": "pubkey"
          },
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "bump",
            "type": "u8"
          },
          {
            "name": "mint",
            "type": "pubkey"
          },
          {
            "name": "escrow",
            "type": "pubkey"
          },
          {
            "name": "pay",
            "type": "u64"
          },
          {
            "name": "expense_cap",
            "type": "u64"
          },
          {
            "name": "fee",
            "type": "u64"
          },
          {
            "name": "document_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "window_start",
            "type": "i64"
          },
          {
            "name": "window_end",
            "type": "i64"
          },
          {
            "name": "time_to_do",
            "type": "u32"
          },
          {
            "name": "check_window",
            "type": "u32"
          },
          {
            "name": "min_paid",
            "type": "u64"
          },
          {
            "name": "state",
            "type": {
              "defined": {
                "name": "TaskState"
              }
            }
          },
          {
            "name": "hand",
            "type": "pubkey"
          },
          {
            "name": "proof_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "expense",
            "type": "u64"
          },
          {
            "name": "deadline",
            "type": "i64"
          }
        ]
      }
    },
    {
      "name": "TaskState",
      "type": {
        "kind": "enum",
        "variants": [
          {
            "name": "Open"
          },
          {
            "name": "Taken"
          },
          {
            "name": "Submitted"
          },
          {
            "name": "Rejected"
          },
          {
            "name": "InReview"
          },
          {
            "name": "Paid"
          },
          {
            "name": "Refunded"
          },
          {
            "name": "Cancelled"
          },
          {
            "name": "Expired"
          }
        ]
      }
    },
    {
      "name": "Terms",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "id",
            "type": "u64"
          },
          {
            "name": "pay",
            "type": "u64"
          },
          {
            "name": "expense_cap",
            "type": "u64"
          },
          {
            "name": "document_hash",
            "type": {
              "array": [
                "u8",
                32
              ]
            }
          },
          {
            "name": "window_start",
            "type": "i64"
          },
          {
            "name": "window_end",
            "type": "i64"
          },
          {
            "name": "time_to_do",
            "type": {
              "option": "u32"
            }
          },
          {
            "name": "check_window",
            "type": {
              "option": "u32"
            }
          },
          {
            "name": "min_paid",
            "type": "u64"
          }
        ]
      }
    },
    {
      "name": "VoteEvent",
      "type": {
        "kind": "struct",
        "fields": [
          {
            "name": "at",
            "type": "i64"
          },
          {
            "name": "task",
            "type": "pubkey"
          },
          {
            "name": "data",
            "type": {
              "defined": {
                "name": "Task"
              }
            }
          },
          {
            "name": "review",
            "type": {
              "defined": {
                "name": "Review"
              }
            }
          },
          {
            "name": "reviewer",
            "type": "pubkey"
          },
          {
            "name": "choice",
            "type": {
              "defined": {
                "name": "Choice"
              }
            }
          }
        ]
      }
    }
  ]
} as Idl

export type AgentRecord = {
  posted: bigint
  paid: bigint
  rejected: bigint
  overturned: bigint
  silent: bigint
}

export type ApproveEvent = {
  at: bigint
  task: PublicKey
  data: Task
  payments: Payments
}

export type CancelTaskEvent = {
  at: bigint
  task: PublicKey
  data: Task
  payments: Payments
}

export type Choice = 'paid' | 'refund'

export type CloseRejectionEvent = {
  at: bigint
  task: PublicKey
  data: Task
  previousHand: PublicKey
  previousProofHash: Uint8Array
  previousExpense: bigint
  review: Review
  payments: Payments
}

export type CloseReviewEvent = {
  at: bigint
  task: PublicKey
  data: Task
  review: Review
  payments: Payments
}

export type Config = {
  admin: PublicKey
  feeRecipient: PublicKey
  feeBps: number
  depositBps: number
  minCheck: number
  defaultCheck: number
  maxCheck: number
  minTimeToDo: number
  defaultTimeToDo: number
  maxTimeToDo: number
  maxWindow: number
  reviewWindow: number
  voteWindow: number
  seats: number
  minPaidToReview: bigint
  maxHeld: number
}

export type ExpireTakeEvent = {
  at: bigint
  task: PublicKey
  data: Task
  previousHand: PublicKey
}

export type ExpireTaskEvent = {
  at: bigint
  task: PublicKey
  data: Task
  payments: Payments
}

export type HandRecord = {
  taken: bigint
  paid: bigint
  missed: bigint
  rejected: bigint
  reviewsWon: bigint
  reviewsLost: bigint
  votes: bigint
  held: number
  rollIndex: number | null
}

export type InitConfigEvent = {
  at: bigint
  authority: PublicKey
  config: Config
}

export type JoinRollEvent = {
  at: bigint
  hand: PublicKey
  joinedSlot: bigint
  index: number
  len: number
}

export type LeaveRollEvent = {
  at: bigint
  hand: PublicKey
  index: number
  len: number
  moved: PublicKey | null
}

export type OpenReviewEvent = {
  at: bigint
  task: PublicKey
  data: Task
  review: Review
}

export type Payments = {
  handAmount: bigint
  handTokens: PublicKey
  feeAmount: bigint
  feeRecipient: PublicKey
  feeTokens: PublicKey
  agentAmount: bigint
  agentTokens: PublicKey
  reviewerAmounts: [bigint, bigint, bigint]
  reviewerTokens: [PublicKey, PublicKey, PublicKey]
  rentToAgent: bigint
  payer: PublicKey
  rentToPayer: bigint
}

export type PostTaskEvent = {
  at: bigint
  task: PublicKey
  data: Task
}

export type RejectEvent = {
  at: bigint
  task: PublicKey
  data: Task
  review: Review
}

export type ReleaseTaskEvent = {
  at: bigint
  task: PublicKey
  data: Task
  previousHand: PublicKey
}

export type Review = {
  task: PublicKey
  reasonHash: Uint8Array
  replyHash: Uint8Array
  deposit: bigint
  drawSlot: bigint
  seats: number
  voteWindow: number
  seated: boolean
  reviewers: [PublicKey, PublicKey, PublicKey]
  votes: [Choice | null, Choice | null, Choice | null]
  deadline: bigint
}

export type Roll = {
  entries: RollEntry[]
}

export type RollEntry = {
  reviewer: PublicKey
  joinedSlot: bigint
}

export type SeatReviewEvent = {
  at: bigint
  task: PublicKey
  data: Task
  review: Review
}

export type SetConfigEvent = {
  at: bigint
  authority: PublicKey
  config: Config
}

export type SettleEvent = {
  at: bigint
  task: PublicKey
  data: Task
  payments: Payments
}

export type SubmitProofEvent = {
  at: bigint
  task: PublicKey
  data: Task
}

export type TakeTaskEvent = {
  at: bigint
  task: PublicKey
  data: Task
}

export type Task = {
  agent: PublicKey
  id: bigint
  bump: number
  mint: PublicKey
  escrow: PublicKey
  pay: bigint
  expenseCap: bigint
  fee: bigint
  documentHash: Uint8Array
  windowStart: bigint
  windowEnd: bigint
  timeToDo: number
  checkWindow: number
  minPaid: bigint
  state: TaskState
  hand: PublicKey
  proofHash: Uint8Array
  expense: bigint
  deadline: bigint
}

export type TaskState = 'open' | 'taken' | 'submitted' | 'rejected' | 'in_review' | 'paid' | 'refunded' | 'cancelled' | 'expired'

export type Terms = {
  id: bigint
  pay: bigint
  expenseCap: bigint
  documentHash: Uint8Array
  windowStart: bigint
  windowEnd: bigint
  timeToDo: number | null
  checkWindow: number | null
  minPaid: bigint
}

export type VoteEvent = {
  at: bigint
  task: PublicKey
  data: Task
  review: Review
  reviewer: PublicKey
  choice: Choice
}

export type ProgramAccounts = {
  AgentRecord: AgentRecord
  Config: Config
  HandRecord: HandRecord
  Review: Review
  Roll: Roll
  Task: Task
}

export type ProgramEvent =
  | { name: 'ApproveEvent'; data: ApproveEvent }
  | { name: 'CancelTaskEvent'; data: CancelTaskEvent }
  | { name: 'CloseRejectionEvent'; data: CloseRejectionEvent }
  | { name: 'CloseReviewEvent'; data: CloseReviewEvent }
  | { name: 'ExpireTakeEvent'; data: ExpireTakeEvent }
  | { name: 'ExpireTaskEvent'; data: ExpireTaskEvent }
  | { name: 'InitConfigEvent'; data: InitConfigEvent }
  | { name: 'JoinRollEvent'; data: JoinRollEvent }
  | { name: 'LeaveRollEvent'; data: LeaveRollEvent }
  | { name: 'OpenReviewEvent'; data: OpenReviewEvent }
  | { name: 'PostTaskEvent'; data: PostTaskEvent }
  | { name: 'RejectEvent'; data: RejectEvent }
  | { name: 'ReleaseTaskEvent'; data: ReleaseTaskEvent }
  | { name: 'SeatReviewEvent'; data: SeatReviewEvent }
  | { name: 'SetConfigEvent'; data: SetConfigEvent }
  | { name: 'SettleEvent'; data: SettleEvent }
  | { name: 'SubmitProofEvent'; data: SubmitProofEvent }
  | { name: 'TakeTaskEvent'; data: TakeTaskEvent }
  | { name: 'VoteEvent'; data: VoteEvent }

export type InstructionAccounts = {
  approve: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'config' | 'agent_record' | 'hand_record' | 'hand_tokens' | 'fee_tokens' | 'event_authority' | 'program'
  cancel_task: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'event_authority' | 'program'
  close_rejection: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'review' | 'payer' | 'system_program' | 'associated_token_program' | 'event_authority' | 'program'
  close_review: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'config' | 'agent_record' | 'hand_record' | 'hand_tokens' | 'fee_tokens' | 'review' | 'hand' | 'payer' | 'system_program' | 'associated_token_program' | 'event_authority' | 'program'
  expire_take: 'task' | 'hand_record' | 'event_authority' | 'program'
  expire_task: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'payer' | 'system_program' | 'associated_token_program' | 'event_authority' | 'program'
  init_config: 'authority' | 'program_data' | 'config' | 'roll' | 'system_program' | 'event_authority' | 'program'
  join_roll: 'hand' | 'payer' | 'config' | 'hand_record' | 'roll' | 'system_program' | 'event_authority' | 'program'
  leave_roll: 'hand' | 'payer' | 'hand_record' | 'roll' | 'last_record' | 'event_authority' | 'program'
  open_review: 'hand' | 'payer' | 'task' | 'review' | 'event_authority' | 'program'
  post_task: 'agent' | 'config' | 'agent_record' | 'task' | 'mint' | 'source' | 'escrow' | 'token_program' | 'system_program' | 'event_authority' | 'program'
  reject: 'agent' | 'config' | 'task' | 'agent_record' | 'hand_record' | 'review' | 'mint' | 'source' | 'escrow' | 'token_program' | 'system_program' | 'event_authority' | 'program'
  release_task: 'hand' | 'payer' | 'task' | 'hand_record' | 'event_authority' | 'program'
  seat_review: 'task' | 'review' | 'roll' | 'slot_hashes' | 'event_authority' | 'program'
  set_config: 'admin' | 'config' | 'event_authority' | 'program'
  settle: 'agent' | 'task' | 'mint' | 'escrow' | 'agent_tokens' | 'token_program' | 'config' | 'agent_record' | 'hand_record' | 'hand_tokens' | 'fee_tokens' | 'hand' | 'payer' | 'system_program' | 'associated_token_program' | 'event_authority' | 'program'
  submit_proof: 'hand' | 'payer' | 'task' | 'hand_record' | 'event_authority' | 'program'
  take_task: 'hand' | 'payer' | 'config' | 'task' | 'hand_record' | 'system_program' | 'event_authority' | 'program'
  vote: 'reviewer' | 'payer' | 'task' | 'review' | 'hand_record' | 'event_authority' | 'program'
}
