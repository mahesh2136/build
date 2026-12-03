
pipeline {
    agent any

    stages {
        stage('Credential Test') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'docker-registry-token',
                        variable: 'REGISTRY_TOKEN'
                    )
                ]) {
                    sh '''
                        if [ -n "$REGISTRY_TOKEN" ]; then
                            echo "Credential is available"
                        else
                            echo "Credential is missing"
                            exit 1
                        fi
                    '''
                }
            }
        }
    }
}
