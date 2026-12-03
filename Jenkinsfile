
pipeline {
    agent any

    stages {
        stage('Build') {
            steps {
                echo 'Building application'
            }
        }
    }

    post {
        success {
            emailext(
                subject: "SUCCESS: ${JOB_NAME} #${BUILD_NUMBER}",
                body: "Build completed successfully.\n${BUILD_URL}",
                to: 'mahesh.arkalla91@gmail.com'
            )
        }

        failure {
            emailext(
                subject: "FAILED: ${JOB_NAME} #${BUILD_NUMBER}",
                body: "Build failed. Check logs:\n${BUILD_URL}",
                to: 'mahesh.arkalla91@gmail.com'
            )
        }
    }
}
