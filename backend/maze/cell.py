from dataclasses import dataclass
from typing import Optional


@dataclass(eq=False)
class Cell:

    row: int
    col: int

    is_wall: bool = True

    visited: bool = False

    is_start: bool = False
    is_end: bool = False

    parent: Optional["Cell"] = None

    def __hash__(self):
        return hash((self.row, self.col))