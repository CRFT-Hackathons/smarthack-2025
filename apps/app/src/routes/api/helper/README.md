### generateCurriculum -> recieves a Blob pdf,

                       -> returns {curriculum, skillTree, fileUri, fileMimeType}


### generateLesson -> receives a title, description, fileUri, fileMimeType

                    -> return lesson

### personalizedLessonEndpoint -> receives lessonContent, stylePrompt

-> returns newLessonText

### generatePracticeQuiz -> receives a list of lessonTexts, and a number of questions, and a difficulty level out of 10

                        -> returns a list of `number of questions` of different questions of the following type {"question", "possibleAnswers":["answe1","answe2","answer3"], "correctAnswer": "answer1"}
