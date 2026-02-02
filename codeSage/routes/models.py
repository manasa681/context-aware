# Copyright 2025 Gurveer Singh Virk, Manthan Vijaywargia, Preet Sarda, Srikar Pothapragada
# All Rights Reserved.
# This code is submitted for the purpose of partial fulfilment of requirements for the award of the degree of Bachelor of Technology in Computer Science and Engineering at Keshav Memorial Institute of Technology, Hyderabad.
# Any other use, copying, distribution, or modification requires explicit permission from the copyright holders.

from pydantic import BaseModel

class ChangeModelRequest(BaseModel):
    """
    Request model for changing the current LLM provider and model ID.
    """
    provider: str
    id: str

class ModuleUploadRequest(BaseModel):
    """
    Request model for uploading a Python module.
    """
    module_name: str


class ChatRequest(BaseModel):
    """
    Request model for chat workflow.
    """
    prompt: str

class ContextRequest(BaseModel):
    """
    Request model for context operations.
    """
    id: str